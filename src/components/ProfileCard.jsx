import { Link } from "react-router"
import { MdOutlineEdit } from "react-icons/md";
import { AiTwotoneMail } from "react-icons/ai";
import { FaPhone } from "react-icons/fa";
import { FaAddressBook } from "react-icons/fa";
import { AiOutlineGlobal } from "react-icons/ai";

const ProfileCard = ({ good }) => {
  return (
    <>
      <div className="card">
        <figure>
            <img src={`${good.imageUrl}`} alt="" className="card__image" />
        </figure>
        <div className="content">
          <h3>
            {good.name}
            <span className="edit__icon--large"><MdOutlineEdit /></span>
          </h3>
          <p><span><AiTwotoneMail /></span>{good.email}</p>
          <p className="address"><span><FaAddressBook /></span>{good.address}</p>
          <p><span><FaPhone /></span>{good.phone}</p>
          <p className="website">
            <Link to={"/"}>
                <span><AiOutlineGlobal /></span>
                {good.website}
            </Link>
          </p>
          <div className="logo">
            <img src="https://imgproxy.attic.sh/insecure/f:png/plain/https://attic.sh/dytnpcxuxs1vagyiurlby27m6kak" />
            <div className="logo-content">
                <h4>{good.company}</h4>
                <p className="truncated-text">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minus iste omnis quasi error modi asperiores pariatur eveniet totam eum, harum tenetur repellat ducimus dolorum fuga recusandae, repellendus, labore aut maiores!</p>
            </div>            
          </div>
        </div>        
      </div>
    </>
  )
}

export default ProfileCard