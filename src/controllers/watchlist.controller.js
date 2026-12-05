import {prisma} from "../config/db.js"

const addtoWatchList = async(req, res)=>{
    const {movieId, status, rating, notes}= req.body;

    const movie= await prisma.movie.findUnique({
        where:{id:movieId}
    })
    if(!movie){
        return res.status(404).json({
            message:"Please select a movie first"     
        })
    }
    // find weather this movie is already added to this watchlist 

    const ismovieaddedtoWatchList = await prisma.watchlistItem.findUnique({
        where: {
                userId_movieId: {
                userId: req.user.id,
                movieId: movieId
            }
        }
    })

    if(ismovieaddedtoWatchList){
        return res.status(400).json({
            message:"Movie already in the watchlist"
        })
    }

    const watchlist= await prisma.watchlistItem.create({
        data:{
            userId: req.user.id,
            movieId,
            status: status || "PLANNED",
            rating,
            notes: notes || "",
        }
    })

    return res.status(201).json({
        status:"success",
        message:"Watchlist created",
        data:{watchlist}
    })
    

}

const removefromWatchList= async(req, res)=>{
    const watchlistId= req.params.id;
    const watchlistItem= await prisma.watchlistItem.findUnique({
        where:{id: watchlistId}
    })

    if(!watchlistItem){
        return res.status(404).json({
            status:"fail",
            message:"No watchlist is present with this id"
        })
    }

    // Ensure only owner can delete 

    if(watchlistItem.userId !== req.user.id ){
        return res.status(400).json({
            message:"not allowed to update this item"
        })
    }

    await prisma.watchlistItem.delete({
        where:{id: watchlistId}
    })

    return res.status(201).json({
        status:"success",
        message:"Movie Removed from WatchList"
    })


}


const updateWatchList= async( req, res)=>{
    const {rating, status, notes}= req.body;
    const watchlistItem= await prisma.watchlistItem.findUnique({
        where:{id: req.params.id}
    })

    if(!watchlistItem){
        return res.status(404).json({
            message:"WatchList Item not found"
        })
    }

    // Ensure only owner can update this 
    if(req.user.id !== watchlistItem.userId){
        return status(400).json({
            message:"Not allowed to update this watchlist item"
        })
    }

     // Build update data
    const updateData = {};
    if (status !== undefined) updateData.status = status.toUpperCase();
    if (rating !== undefined) updateData.rating = rating;
    if (notes !== undefined) updateData.notes = notes;
    
    // Update watchlist item
    const updatedItem = await prisma.watchlistItem.update({
    where: { id: req.params.id },
    data: updateData,
    });

    res.status(200).json({
    status: "success",
    data: {
      watchlistItem: updatedItem,
    },
  });
}
export {addtoWatchList, removefromWatchList, updateWatchList};