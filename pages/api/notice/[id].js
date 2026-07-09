import prisma from "../../../lib/prisma";

export default async function handler(req, res) {
  const { id } = req.query;

  // UPDATE NOTICE
  if (req.method === "PUT") {
    try {
      const {
        title,
        body,
        category,
        priority,
        publishDate,
        image,
      } = req.body;

      const updatedNotice = await prisma.notice.update({
        where: {
          id,
        },
        data: {
          title,
          body,
          category,
          priority,
          publishDate: new Date(publishDate),
          image,
        },
      });

      return res.status(200).json(updatedNotice);

    } catch (error) {
      return res.status(500).json({
        error: error.message,
      });
    }
  }

  // DELETE NOTICE
  if (req.method === "DELETE") {
    try {
      await prisma.notice.delete({
        where: {
          id,
        },
      });

      return res.status(200).json({
        message: "Notice deleted successfully",
      });

    } catch (error) {
      return res.status(500).json({
        error: error.message,
      });
    }
  }

  return res.status(405).json({
    message: "Method Not Allowed",
  });
}