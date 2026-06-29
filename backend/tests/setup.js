process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-key-for-jwt-minimum-32-chars!!';
process.env.JWT_REFRESH_SECRET = 'test-refresh-secret-key-minimum-32-chars!';
process.env.DB_NAME = 'tms_enterprise_test';
process.env.LOG_LEVEL = 'error';

jest.setTimeout(30000);
