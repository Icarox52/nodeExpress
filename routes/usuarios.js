import { Router } from "express";

const router = Router();

router.get("/", async(req, res) => {
    db.query("SELECT * FROM usuarios", (err, results) => {
        if (err) {
            console.error('Erro na busca de usuarios: ', err)

            return res.status(500).json({erro: "Internal server error"})
        }

        res.json(results)
    })
})


router.post("/", (req, res) => {
        const {nome, email, idade} = req.body;
        db.query("INSERT INTO usuarios (nome, email, idade) VALUES (?, ?, ?)", [nome, email, idade], (err, result => {
            if(err){
                return res.status(500).json({erro: err})
            }

            res.status(201).json({ id: result.insertId, nome, email, idade})
        }))
})

export default router