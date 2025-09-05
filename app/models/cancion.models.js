module.exports=(sequelize, Sequelize)=>{ 
    
    const Song= sequelize.define("Cancion", {
        idSong : {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre : {
            type: Sequelize.STRING
        },
        artista : {
            type: Sequelize.STRING
        },
        duracion : {
            type: Sequelize.INTEGER
        },
        extension : {
            type: Sequelize.STRING
        },
        album : {
            type: Sequelize.STRING
        },
        anoLanzamiento : {
            type: Sequelize.STRING
        }
    });
    return Song;
};