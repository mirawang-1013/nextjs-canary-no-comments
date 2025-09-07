const nextJest = require("next/jest");

const createJestConfig = nextJest({
  
  dir: "./",
});


const customJestConfig = {
  testEnvironment: "jsdom",
  testMatch: ["./**/*.test.{ts,tsx}"],
};


module.exports = createJestConfig(customJestConfig);
