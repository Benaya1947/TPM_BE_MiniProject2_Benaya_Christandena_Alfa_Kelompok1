import { prisma } from "../utils/prismaClient.js";

export async function getAllItems(req, res, next) {
  try {
    const items = await prisma.item.findMany({
      include: {
        category: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    next(error);
  }
}

export async function getItemById(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid item ID",
      });
    }

    const item = await prisma.item.findUnique({
      where: {
        id: id,
      },
      include: {
        category: true,
      },
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
}

export async function createItem(req, res, next) {
  try {
    const { name, quantity, condition, location, categoryId } = req.body;

    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const newItem = await prisma.item.create({
      data: {
        name: name.trim(),
        quantity,
        condition: condition.trim(),
        location: location.trim(),
        categoryId,
      },
      include: {
        category: true,
      },
    });

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      data: newItem,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateItem(req, res, next) {
  try {
    const id = Number(req.params.id);

    const { name, quantity, condition, location, categoryId } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid item ID",
      });
    }

    const existingItem = await prisma.item.findUnique({
      where: {
        id: id,
      },
    });

    if (!existingItem) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const updatedItem = await prisma.item.update({
      where: {
        id: id,
      },
      data: {
        name: name.trim(),
        quantity,
        condition: condition.trim(),
        location: location.trim(),
        categoryId,
      },
      include: {
        category: true,
      },
    });

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      data: updatedItem,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteItem(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid item ID",
      });
    }

    const existingItem = await prisma.item.findUnique({
      where: {
        id: id,
      },
    });

    if (!existingItem) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    await prisma.item.delete({
      where: {
        id: id,
      },
    });

    res.status(200).json({
      success: true,
      message: "Item deleted successfully",
    });
  } catch (error) {
    next(error);
  }
}
