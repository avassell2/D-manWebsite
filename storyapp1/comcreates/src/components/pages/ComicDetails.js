import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import Chapter from "../chapter";
import "./ComicDetails.scss";
import { Button } from '../Button';
//import Chapters from "../chapters.js";
import React from 'react';

import MoreHorizIcon from "@mui/icons-material/MoreHoriz";



import { AuthContext } from "../authContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import { chapterlist } from "../chapterlist";
import { Title } from "@mui/icons-material";


const ComicDetails = ({}) => {
  const { seriesId } = useParams(); 
  console.log("Series ID from URL:", seriesId);
  const [chapterNumber, setchapterNumber] = useState("");
  const [chapterTitle, setTitle] = useState("");
  const [openUpdate, setOpenUpdate] = useState(false);
const { currentUser } = useContext(AuthContext);
const [menuOpen, setMenuOpen] = useState(false);
const navigate = useNavigate()






const chaptersSorted =chapterlist;

    const chapters = [...chaptersSorted].reverse();






  const queryClient = useQueryClient();

  const mutation = useMutation(
    (newChapter) => {
      return makeRequest.post("/chapters", newChapter);
    },
    {
      onSuccess: () => {
        // Invalidate and refetch
        queryClient.invalidateQueries(["chapters"]);
      },
    }
  );



  const handleClick = async (e) => {
    e.preventDefault();
    
    
    mutation.mutate({ chapterTitle, chapterNumber, seriesId });
    setTitle("");
    setchapterNumber("");
    alert("Chapter submitted!")
    
  };



  const deleteMutation = useMutation(
    (chapterId) => {
      return makeRequest.delete("/chapters/" + chapterId);
    },
    {
      onSuccess: () => {
        // Invalidate and refetch
        queryClient.invalidateQueries(["chapters"]);
      },
    }
  );

  const handleDelete = () => {
    deleteMutation.mutate(chapters[0].id);
  };


  const getImagePath = (imageName) => {
    try {
      return require(`../../static/dman/covers/dmanCover1.png`);
    } catch (error) {
      return require("../../upload/no_image.jpg"); // Default fallback image
    }
  };
  

  let intialBtnText = "Add Chapter";

  const [buttonText, setButtonText] = useState(intialBtnText); //same as creating your state variable where "Next" is the default value for buttonText and setButtonText is the setter function for your state variable instead of setState
 
  
  const handleBtnText = () => {
    setButtonText((state) => (state === "x" ? intialBtnText : "x"));
  };


  
    

  return (
    
    <div className="container">
<div className="container2">




   <img
 className="seriesThumbnail"
 src={require(`../../static/dman/covers/dmanCover1.png`)}
 alt="Series Thumbnail"
/>


<div className="keyDetails">



<h1 className="seriesTitle">Netherverse 20XX</h1>

<div className="authorContainer">


<h3 className="author">Author: v7_majin </h3>
  


 
</div>


<h3 className="descHeader">Description</h3>
<p className="description"> The Supernatural hides in the shadows of Nighthall City, how does our teenage chum , Alek navigate the chaos?</p>
                    
        
      
  <div className="chaptersContainer">     
      <h3>Chapters</h3>
      <ul>
  {/* Show author/series thumbnail once */}
 

  {/* List of chapters */}
  {console.log("this is size:" +chapters.length)}



  {chapters.length > 0 ? (
   
    
          chapters?.map((chapter) => <Chapter chapter={chapter} key={chapter.id} />)
        
      ) : (
        <p>No chapters available</p>
      )}
     </ul>
     </div>
   </div>
</div>
    </div>
  );
}

export default ComicDetails;
