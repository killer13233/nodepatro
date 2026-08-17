import { envs } from "./config";
import { MongoDatabase } from "./data/mongodb";
import { AppRoutes } from "./presentation/routes";
import { Server } from "./presentation/server";

(() => {
    main();
})();

async function main() {
    // todo de la base de datos
     await MongoDatabase.connect({
        mongoUrl: envs.MONGO_URL,
        dbName  : envs.MONGO_DB_NAME,
    })

    // inicio del servidor
    console.log("object");

    new Server({
        port: envs.PORT,
        routes:AppRoutes.routes
    }).start();
}