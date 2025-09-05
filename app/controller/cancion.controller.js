const db = require("../models");
const Song = db.canciones;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

   const Cancion = {
        nombre: req.body.nombre,
        artista: req.body.artista,
        duracion : req.body.duracion,
        extension : req.body.extension,
        album : req.body.album,
        anoLanzamiento : req.body.anoLanzamiento
       };

    Song.create(Cancion)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the Song."
            });
        });
};

exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Song.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving Song."
            });
        });
};

 exports.findOne = (req, res) => {
        const id = req.params.id;

        Song.findByPk(id)
            .then(data => {
                res.send(data);
            })
            .catch(err => {
                res.status(500).send({
                    message: "Error retrieving Curso with id=" + id
                });
            });
    };

exports.update = (req, res) => {
    const id = req.params.id;

    Song.update(req.body, {
        where: { idSong: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Song was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Song with id=${id}. Maybe Song was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Song with id=" + id
            });
        });
};

exports.delete = (req, res) => {
    const id = req.params.id;
   Song.destroy({
        where: { idSong: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Song was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Song with id=${id}. El cancion no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Song with id=" + id
            });
        });
};

exports.deleteAll = (req, res) => {
    Song.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Song were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all Songs."
            });
        });
};