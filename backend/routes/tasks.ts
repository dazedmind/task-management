import express from "express";
import { db } from "../src/db/database.js";
import { taskTable } from "../src/db/schema.js";
import { eq } from "drizzle-orm";

const router = express.Router();

// GET all tasks
router.get("/", async function (req, res, next) {
  try {
    const allTasks = await db.select().from(taskTable);
    res.json(allTasks);
  } catch (error) {
    next(error);
  }
});

// POST - create a new task
router.post("/", async function (req, res, next) {
  try {
    console.log("req.body:", req.body);
    const body = req.body;
    const newTask = await db.insert(taskTable).values(body).returning();
    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
});

// PUT - update a task by id
router.put("/:id", async function (req, res, next) {
  try {
    const id = Number(req.params.id);
    const body = req.body;
    const updated = await db
      .update(taskTable)
      .set(body)
      .where(eq(taskTable.id, id))
      .returning();
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// DELETE - delete a task by id
router.delete("/:id", async function (req, res, next) {
  try {
    const id = Number(req.params.id);
    const deleted = await db
      .delete(taskTable)
      .where(eq(taskTable.id, id))
      .returning();
    res.json(deleted);
  } catch (error) {
    next(error);
  }
});

export default router;