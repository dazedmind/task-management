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
    const { title, description } = req.body;

    // validation
    if (!title || title.trim() === "") {
      res.status(400).json({ error: "Task name is required." });
      return;
    }

    if (!description || description.trim() === "") {
      res.status(400).json({ error: "Task description is required." });
      return;
    }

    const newTask = await db.insert(taskTable).values({ title: title.trim(), description: description.trim() }).returning();
    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
});

// PUT - update a task by id
router.put("/:id", async function (req, res, next) {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid task ID." });
      return;
    }

    const { title, description, isComplete } = req.body;

    // validate title/description 
    if (title !== undefined && title.trim() === "") {
      res.status(400).json({ error: "Task name cannot be blank." });
      return;
    }

    if (description !== undefined && description.trim() === "") {
      res.status(400).json({ error: "Task description cannot be blank." });
      return;
    }

    const updated = await db
      .update(taskTable)
      .set({
        ...(title !== undefined && { title: title.trim() }),
        ...(description !== undefined && { description: description.trim() }),
        ...(isComplete !== undefined && { isComplete }),
      })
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

    // check if id is valid 
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid task ID." });
      return;
    }

    const deleted = await db
      .delete(taskTable)
      .where(eq(taskTable.id, id))
      .returning();

    // check if task actually existed
    if (deleted.length === 0) {
      res.status(404).json({ error: "Task not found." });
      return;
    }

    res.json(deleted);
  } catch (error) {
    next(error);
  }
});

export default router;