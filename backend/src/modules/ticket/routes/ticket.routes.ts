import { Router } from "express";
import { UserRole } from "@prisma/client";
import { validate } from "../../../middlewares/validate.middleware.js";
import {
  authMiddleware,
  permissionMiddleware,
} from "../../../middlewares/auth.middleware.js";
import {
  createTicket,
  listTickets,
  getTicketById,
  updateTicket,
  updateTicketStatus,
  listComments,
  addComment,
} from "../controllers/ticket.controller.js";
import {
  createTicketBodySchema,
  updateTicketBodySchema,
  updateTicketStatusBodySchema,
  listTicketsQuerySchema,
  ticketParamsSchema,
  createCommentBodySchema,
} from "../validators/ticket.validators.js";

const router = Router();

router.use(authMiddleware);

/**
 * @openapi
 * /api/v1/tickets:
 *   get:
 *     tags: [Tickets]
 *     summary: List tickets with search and status filter
 */
router.get("/", validate({ query: listTicketsQuerySchema }), listTickets);

/**
 * @openapi
 * /api/v1/tickets:
 *   post:
 *     tags: [Tickets]
 *     summary: Create a new ticket
 */
router.post("/", validate({ body: createTicketBodySchema }), createTicket);

/**
 * @openapi
 * /api/v1/tickets/{id}:
 *   get:
 *     tags: [Tickets]
 *     summary: Get ticket by id
 */
router.get("/:id", validate({ params: ticketParamsSchema }), getTicketById);

/**
 * @openapi
 * /api/v1/tickets/{id}:
 *   patch:
 *     tags: [Tickets]
 *     summary: Update ticket fields
 */
router.patch(
  "/:id",
  permissionMiddleware([UserRole.ADMIN, UserRole.AGENT]),
  validate({ params: ticketParamsSchema, body: updateTicketBodySchema }),
  updateTicket,
);

/**
 * @openapi
 * /api/v1/tickets/{id}/status:
 *   patch:
 *     tags: [Tickets]
 *     summary: Change ticket status via state machine
 */
router.patch(
  "/:id/status",
  permissionMiddleware([UserRole.ADMIN, UserRole.AGENT]),
  validate({
    params: ticketParamsSchema,
    body: updateTicketStatusBodySchema,
  }),
  updateTicketStatus,
);

/**
 * @openapi
 * /api/v1/tickets/{id}/comments:
 *   get:
 *     tags: [Comments]
 *     summary: List comments for a ticket
 */
router.get(
  "/:id/comments",
  validate({ params: ticketParamsSchema }),
  listComments,
);

/**
 * @openapi
 * /api/v1/tickets/{id}/comments:
 *   post:
 *     tags: [Comments]
 *     summary: Add comment to ticket
 */
router.post(
  "/:id/comments",
  validate({ params: ticketParamsSchema, body: createCommentBodySchema }),
  addComment,
);

export default router;
