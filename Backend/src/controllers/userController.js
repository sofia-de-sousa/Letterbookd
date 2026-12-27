import pool from '../config/database.js'
import bcrypt from 'bcrypt'

async function getUsers(req, res) {
    const user_info = await pool.query(
        'SELECT id, username, display_name, email, is_public, created_at FROM users'
    )

    res.json(user_info.rows)
}

async function createUser(req, res) {
    try {
        const password_encryption = await bcrypt.hash(
            req.body.password,
            10
        )
        const user = await pool.query(
            'INSERT INTO users(username, display_name, email, password_hash) VALUES($1, $2, $3, $4) RETURNING id, username, display_name, email, is_public, created_at',
            [req.body.username, req.body.display_name, req.body.email, password_encryption]
        )

        res.status(201).json(user.rows)
    } 
    catch(error) {
        console.log(error)

        if (error.code === '23505') {
            if (error.constraint === 'users_username_lower_unique') {
                res.status(409).json({
                    "message": "username already in use"
                })
            }
            else {
                res.status(409).json({
                    "message": "email already in use"
                })
            }
        }
        else {
            res.status(500).json({
                "message": "internal server error"
            })
        }
    } 
}

export { getUsers, createUser }