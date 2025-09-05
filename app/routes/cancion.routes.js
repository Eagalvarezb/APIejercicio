module.exports = app => {
    const Canciones = require("../controller/cancion.controller.js");
    var router = require("express").Router();
    
    router.post("/create/", Canciones.create);
   
    router.get("/", Canciones.findAll);

    router.get("/:nombre", Canciones.findOne);
 
    router.put("/update/:id", Canciones.update);
    
    router.delete("/delete/:id", Canciones.delete);
 
    router.delete("/delete/", Canciones.deleteAll);
   app.use("/api/song", router);
};