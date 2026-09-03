/**
 * Standardized API Response Helpers
 */

const successResponse = (res, message = 'Success', data = null, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString(),
  });
};

const placeholderResponse = (res, moduleName, endpointDescription, sampleData = null) => {
  return res.status(200).json({
    success: true,
    status: 'placeholder',
    module: moduleName,
    message: `${moduleName} API placeholder: ${endpointDescription}. Full business logic will be implemented in the next phase.`,
    data: sampleData,
    timestamp: new Date().toISOString(),
  });
};

const errorResponse = (res, message = 'Internal Server Error', statusCode = 500, error = null) => {
  const response = {
    success: false,
    message,
    timestamp: new Date().toISOString(),
  };

  if (process.env.NODE_ENV === 'development' && error) {
    response.error = error.message || error;
  }

  return res.status(statusCode).json(response);
};

module.exports = {
  successResponse,
  placeholderResponse,
  errorResponse,
};
