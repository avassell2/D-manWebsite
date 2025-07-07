import "./chapter.scss";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteOutlinedIcon from "@mui/icons-material/FavoriteOutlined";
import TextsmsOutlinedIcon from "@mui/icons-material/TextsmsOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";

import { useContext } from "react";
import { AuthContext } from "./authContext";
import { Button } from './Button';





const Chapter = ({ chapter }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentUser } = useContext(AuthContext);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [chapterTitle, setTitle] = useState(chapter.chapterTitle);
  const [chapterNumber, setchapterNumber] = useState(chapter.chapterNumber);
  

  

  



 













 

  return (
    
    <div className="wrapper">
         <li className="chapterItems" key={chapter.id}>
            <Link to={`/viewer/episode/${chapter.chapterNumber}`}>
              {chapter.chapterTitle}
            </Link>

           
          
          



            {menuOpen ?  
            <div className="containerDelete">
              

        <div className="top">
          <div className="left">
            
            <input
              type="text"
              placeholder={`Chapter Title?`}
              onChange={(e) => setTitle(e.target.value)}
              value={chapterTitle}
            />
            
          </div>
          <div className="right">
            
          </div>
          <div className="x">
          <input
              type="text"
              placeholder={`Chapter Number?`}
              onChange={(e) => setchapterNumber(e.target.value)}
              value={chapterNumber}
            />
          </div>
        </div>
        <hr />
        <div className="bottom">
          
          

          
          <button onClick={handleClick}>Update Chapter</button>
          <button onClick={handleDelete} style={{marginLeft:"100px", backgroundColor:"red", borderRadius:"5px"}}>delete</button>
        </div>
      </div>
      :null}
          </li>
          </div>
  );
};

export default Chapter;



