import express from "express";

const watchlistRouter = express.Router();
import {addtoWatchList, removefromWatchList, updateWatchList} from "../controllers/watchlist.controller.js"
import {authMiddleware} from "../middleware/authMiddleware.js"
import {validateRequest} from "../middleware/validateRequest.js"
import {addToWatchlistSchema} from "../validators/watchListvalidator.js"

watchlistRouter.post("/",authMiddleware,validateRequest(addToWatchlistSchema), addtoWatchList);
watchlistRouter.delete("/:id",authMiddleware, removefromWatchList)
watchlistRouter.put("/:id",authMiddleware,validateRequest(addToWatchlistSchema), updateWatchList);



export  {watchlistRouter};
