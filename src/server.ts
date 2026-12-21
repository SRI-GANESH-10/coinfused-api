import { app } from "./app.ts";

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, (err) => {
    if (err) {
        console.error(`Could not start on port ${PORT}:`, err.message);
        process.exit(1);
    }
    console.log(`Coinfused API listening at http://localhost:${PORT}`);
});
