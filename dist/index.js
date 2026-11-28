import app from "./app.js";
import { connectToDatabase } from "./modal/worerlead.modal.js";
const port = process.env.PORT || 3000;
app.listen(port, async () => {
    console.log(`server is running http://localhost:${port}`);
    await connectToDatabase();
});
//# sourceMappingURL=index.js.map