const driver = global.MONGOOSE_DRIVER_PATH || "./drivers/node-mongodb-native";



const Connection = require(driver + "/connection");



const Collection = require(driver + "/collection");
