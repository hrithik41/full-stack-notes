import prisma from "../../prisma.js";

export const createNote = async (req, res) => {
  try {
    const { note_title, note_content, user_id } = req.body;

    if (!note_title || !note_title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }
    if (!user_id) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const newNote = await prisma.note.create({
      data: {
        note_title,
        note_content: note_content || "",
        user_id: Number(user_id),
      },
    });

    res.status(201).json(newNote);
  } catch (error) {
    console.error("Create note error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getNotes = async (req, res) => {
  try {
    const { search, user_id } = req.query;

    if (!user_id) {
      return res.status(400).json({ error: "User ID is required in query params" });
    }

    const whereCondition = {
      note_isActive: true,
      user_id: Number(user_id),
    };

    if (search) {
      whereCondition.AND = [
        {
          OR: [
            { note_title: { contains: search } },
            { note_content: { contains: search } },
          ],
        },
      ];
    }

    const notes = await prisma.note.findMany({
      where: whereCondition,
      select: {
        note_id: true,
        note_title: true,
        note_content: true,
        note_createdAt: true,
        note_updatedAt: true,
      },
      orderBy: {
        note_updatedAt: "desc",
      },
    });

    res.json(notes);
  } catch (error) {
    console.error("Fetch notes error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id } = req.query;

    if (!user_id) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const note = await prisma.note.findFirst({
      where: {
        note_id: Number(id),
        user_id: Number(user_id),
      },
    });

    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.json(note);
  } catch (error) {
    console.error("Fetch single note error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { note_title, note_content, note_isActive, user_id } = req.body;

    if (!user_id) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const note = await prisma.note.findFirst({
      where: {
        note_id: Number(id),
        user_id: Number(user_id),
      },
    });

    if (!note) {
      return res.status(404).json({ error: "Note not found or access denied" });
    }

    const updateData = {};
    if (note_title !== undefined) updateData.note_title = note_title;
    if (note_content !== undefined) updateData.note_content = note_content;
    if (note_isActive !== undefined) updateData.note_isActive = note_isActive;
    
    if (note_title !== undefined && (!note_title || !note_title.trim())) {
      return res.status(400).json({ error: "Title cannot be empty" });
    }

    const updatedNote = await prisma.note.update({
      where: { 
        note_id: Number(id),
      },
      data: updateData,
    });

    res.json(updatedNote);
  } catch (error) {
    console.error("Update note error:", error);
    res.status(500).json({ error: "Failed to update note" });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id } = req.query;

    if (!user_id) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const note = await prisma.note.findFirst({
      where: {
        note_id: Number(id),
        user_id: Number(user_id),
      },
    });

    if (!note) {
      return res.status(404).json({ error: "Note not found or access denied" });
    }

    await prisma.note.delete({
      where: { 
        note_id: Number(id),
      },
    });

    res.json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("Delete note error:", error);
    res.status(500).json({ error: "Failed to delete note" });
  }
};