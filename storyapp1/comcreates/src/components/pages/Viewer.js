import React from "react";
import { useParams,useNavigate } from "react-router-dom";
import { useState, useEffect, useRef  } from "react";
import './Viewer.scss';
import { AuthContext } from "../authContext";
import { useContext } from "react";
import { useLocation } from 'react-router-dom';
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { chapterlist } from "../chapterlist";
import { ChapterPages } from "../ChapterPages";



const Viewer = () => {
 
  const [pages , setPages] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [chapters, setChapters] = useState([]);


const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
 

 const navigate = useNavigate();

 const usePreviousParams = () => {
  const params = useParams();
  const prevParamsRef  = useRef(null);

  useEffect(() => {
    prevParamsRef .current = params;
  }, [params]);

 
  return prevParamsRef .current;
};

const prevParams  = usePreviousParams();
const seriesId = prevParams?.seriesId; // 👈 Extract directly
const {chapterId} = useParams(); //This is actually the chapterNumber in the URL
//const  chapterId  = chapters[currentChapterIndex]?.id;
console.log(`chaps id:   ${chapters[currentChapterIndex]?.id}` )

console.log("aaaaaaaaa"+seriesId);


const location = useLocation();



const allPagesByChapter = ChapterPages;

 

 const fetchPages = () => {
  const chapterNumber = chapters[currentChapterIndex]?.chapterNumber;
  if (!chapterNumber) {
    setPages([]);
    return;
  }

  // Get correct pages
  const chapterPages = allPagesByChapter[chapterNumber] || [];

  const sortedPages = chapterPages.slice().sort((a, b) => a.pageNumber - b.pageNumber);
  setPages(sortedPages);

  if (location?.state?.goToLastPage && sortedPages.length > 0) {
    setCurrentPage(sortedPages.length - 1);
  } else {
    setCurrentPage(0);
  }
};
  useEffect(() => {
  fetchPages();
}, [chapters[currentChapterIndex]?.id]);
  const nextPage = () => {
    if (currentPage < pages.length - 1) setCurrentPage(currentPage + 1);


    if (currentPage === pages.length - 1 && currentChapterIndex < chapters?.length - 1) handleNextChapter();
    

  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);


    if (currentPage === 0 && currentChapterIndex > 0) handlePreviousChapter();
  };


  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight" && (currentPage < pages.length - 1 || currentChapterIndex < chapters?.length - 1)) {
        nextPage();
      } else if (e.key === "ArrowLeft" && (currentPage > 0 || currentChapterIndex > 0)) {
        prevPage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPage, pages.length]);


  
  
  
  
  
  
  
  


  const handleNextChapter = () => {
    if (currentChapterIndex < chapters?.length - 1 ) {
      const nextChapter = chapters[currentChapterIndex + 1];
      setCurrentPage(0); //start at 1st page upon entering a new chapter
      navigate(`/viewer/episode/${nextChapter.chapterNumber}`);
    }
  };
  
  const handlePreviousChapter = () => {
    if (currentChapterIndex > 0) {
      const prevChapter = chapters[currentChapterIndex - 1];
      navigate(`/viewer/episode/${prevChapter.chapterNumber}`, {
        state: { goToLastPage: currentPage === 0 }, // only go to last page if user was on first page
      });
    }
  };


  useEffect(() => {
  const fetchChapters = async () => {
    try {
      const fetchedChapters = chapterlist;

       // Reverse only for navigation logic
      
        setChapters(fetchedChapters);
  
        const index = fetchedChapters.findIndex((c) => c.chapterNumber === parseInt(chapterId));
        if (index !== -1) {
          setCurrentChapterIndex(index);
          console.log("ssssssssssaaaaaaa "+ index );
        }
      } catch (err) {
        console.error("Error fetching chapters:", err);
      }
  };

  fetchChapters();
}, [seriesId, chapterId]);

  
  


  const getImagePath = (imageName) => {
    
      return require(`../../static/dman/chapters/${imageName}`);
    
  };
  
  let intialBtnText = "Edit";
  
    const [buttonText, setButtonText] = useState(intialBtnText); //same as creating your state variable where "Next" is the default value for buttonText and setButtonText is the setter function for your state variable instead of setState
   
    
    


    const handleTitcleClick = () => {
      
      
        // Proceed with deletion
      
        //navigate(`/comic/${seriesId}`);
        navigate(`/`);
      
    };
  

  return (
    
    <div className="container">





     
       
      <h1>Chapter {chapterId}</h1>
      {pages.length > 0 ? (
        <div className="viwerContainer">

<div>
 


 <div className="btnContainerChap">
 <button className="seriesButton" onClick={handleTitcleClick}>{"Chapter List" || "Loading..."}</button>
  <button className="prevBtnChap" onClick={handlePreviousChapter} disabled={currentChapterIndex === 0}>
    Previous Chapter
  </button>

  <h1 className="pageNum" >Page: {currentPage + 1}</h1>

  <button className="nextBtnChap" onClick={handleNextChapter} disabled={currentChapterIndex === chapters.length - 1}>
    Next Chapter
  </button>
  </div>
</div>

         
         <div className="btnContainer">
         <button className="prevBtn" onClick={prevPage} disabled={currentPage === 0 && currentChapterIndex === 0}>Previous</button>
            <button className="nextBtn" onClick={nextPage} disabled={currentPage === pages.length - 1 && currentChapterIndex === chapters?.length - 1}>Next</button>
          </div>

          <img className="Page"
 src={getImagePath(pages[currentPage]?.imageUrl)}
  alt=""
  onClick={nextPage} disabled={currentPage === pages.length - 1}
/> 



          <div className="btnContainer">
            <button className="prevBtn" onClick={prevPage} disabled={currentPage === 0 && currentChapterIndex === 0}>Previous</button>
            <button className="nextBtn" onClick={nextPage} disabled={currentPage === pages.length - 1 && currentChapterIndex === chapters?.length - 1}>Next</button>
          </div>

          <div>
 


 <div className="btnContainerChap">
 <button className="seriesButton" onClick={handleTitcleClick}>{"Chapter List" || "Loading..."}</button>
  <button className="prevBtnChap" onClick={handlePreviousChapter} disabled={currentChapterIndex === 0}>
    Previous Chapter
  </button>

  <h1 className="pageNum" >Page: {currentPage + 1}</h1>

  <button className="nextBtnChap" onClick={handleNextChapter} disabled={currentChapterIndex === chapters.length - 1}>
    Next Chapter
  </button>
  </div>
</div>



        </div>
      ) : (
        <p>No pages available</p>
      )}
    </div>
  );
}

export default Viewer;