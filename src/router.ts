import { Router } from "express";

const router = Router();

router.get('/', (req, res) => {
    res.send('Hello, World! fom typescript');
})

router.get('/blog', (req, res) => {
    res.send('blog');
})

export default router;
