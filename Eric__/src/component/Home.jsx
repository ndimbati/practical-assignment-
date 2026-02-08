import './Home.css';
import { GraduationCap, Users, User, Image as ImageIcon } from 'lucide-react';

function Home({ data }) {
    return (
        <div className="home">
            <div className="home-inner">
                <h3 className="home-title">
                    <GraduationCap size={28} />
                    {data?.welcome || "Welcome"}
                </h3>

                <div className="cards-container">
                    <div className="card">
                        <h4 className="card-title">
                            <Users size={20} /> Users
                        </h4>
                        <ul className="user-list">
                            <li className="user-item">
                                <User size={16} /> NSENGIYUMVA Eric
                            </li>
                            <li className="user-item">
                                <User size={16} /> HAKIZIMANA Aimable
                            </li>
                        </ul>
                    </div>

                    <div className="card">
                        <h4 className="card-title">
                            <ImageIcon size={20} /> Image Card
                        </h4>
                        <img className="card-image" src="https://scontent.fnbo18-1.fna.fbcdn.net/v/t39.30808-6/577017538_122203495460430213_338196711157474203_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=_9QDa13EM2gQ7kNvwGl21ht&_nc_oc=AdmxJKtHk1VSSq-bmtbX14qO5CqQRVaxIMlnXgEZKNO8E6XMUh8mbpnZZ8X20HIMHZw&_nc_zt=23&_nc_ht=scontent.fnbo18-1.fna&_nc_gid=zwUam4vHrDO1Rug8pyK-Rw&oh=00_AfsY_0eFVZKbuewuSJciF6Vqjh5jiElZvxhQ4T6UjMTv7g&oe=698B4FDA" alt="Logo" />
                    </div>

                    <div className="card">
                        <h4 className="card-title"></h4>
                        <img className="card-image" src="\\IMAGES\\ccccc.png" alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home;
