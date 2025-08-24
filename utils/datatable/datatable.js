const { Op } = require('sequelize');

class DataTableHelper {
  /**
   * Process DataTable server-side request
   * @param {Object} model - Sequelize model
   * @param {Object} req - Express request object
   * @param {Array} searchableColumns - Array of column names that can be searched
   * @param {Object} options - Additional options (include, where, attributes, etc.)
   * @returns {Object} DataTable formatted response
   */
  static async process(model, req, searchableColumns = [], options = {}) {
    try {
      const {
        draw = 1,
        start = 0,
        length = 10
      } = req.query;

      // Parse search value from DataTables format: search[value]
      const searchValue = req.query['search[value]'] || '';
      
      // Parse ordering from DataTables format: order[0][column], order[0][dir]
      const orderColumn = req.query['order[0][column]'] ? parseInt(req.query['order[0][column]']) : 0;
      const orderDir = req.query['order[0][dir]'] || 'asc';
      
      // Build base query options
      const queryOptions = {
        offset: parseInt(start),
        limit: parseInt(length),
        ...options
      };

      // Handle global search
      if (searchValue && searchableColumns.length > 0) {
        const searchConditions = searchableColumns.map(column => ({
          [column]: {
            [Op.like]: `%${searchValue}%`
          }
        }));

        queryOptions.where = {
          ...queryOptions.where,
          [Op.or]: searchConditions
        };
      }

      // Handle ordering
      if (searchableColumns[orderColumn]) {
        queryOptions.order = [[searchableColumns[orderColumn], orderDir.toUpperCase()]];
      } else if (options.defaultOrder) {
        queryOptions.order = options.defaultOrder;
      }

      // Get total records count (without filters)
      const totalRecords = await model.count({
        include: options.include || [],
        where: options.where || {}
      });

      // Get filtered records
      const { count: filteredRecords, rows: data } = await model.findAndCountAll(queryOptions);

      // Format response for DataTables
      return {
        draw: parseInt(draw),
        recordsTotal: totalRecords,
        recordsFiltered: filteredRecords,
        data: data
      };

    } catch (error) {
      console.error('DataTable Helper Error:', error);
      return {
        draw: parseInt(req.query.draw || 1),
        recordsTotal: 0,
        recordsFiltered: 0,
        data: [],
        error: 'An error occurred while processing the request'
      };
    }
  }

  /**
   * Create a customizable DataTable response with column formatting
   * @param {Object} model - Sequelize model
   * @param {Object} req - Express request object
   * @param {Array} searchableColumns - Array of column names that can be searched
   * @param {Function} customizer - Function to customize each row
   * @param {Object} options - Additional query options
   * @returns {Object} DataTable formatted response
   */
  static async processWithCustomizer(model, req, searchableColumns = [], customizer = null, options = {}) {
    const result = await this.process(model, req, searchableColumns, options);
    
    if (customizer && typeof customizer === 'function') {
      result.data = result.data.map(row => customizer(row));
    }

    return result;
  }
}

module.exports = DataTableHelper;