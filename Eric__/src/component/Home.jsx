import { GraduationCap, Users, User, Image as ImageIcon } from 'lucide-react';

function Home({ data }) {
    return (
        <div className="home">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <GraduationCap size={28} />
                {data?.welcome || "Welcome"}
            </h3><br />
            <div className="cards-container">
                <div className="card">
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Users size={20} /> Users
                    </h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <User size={16} /> NSENGIYUMVA Eric
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <User size={16} /> HAKIZIMANA Aimable
                    </li>
                </ul>
                </div>
                <div className="card">
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <ImageIcon size={20} /> Image Card
                    </h4>
                    <img src="https://scontent.fnbo18-1.fna.fbcdn.net/v/t39.30808-6/577017538_122203495460430213_338196711157474203_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=_9QDa13EM2gQ7kNvwGl21ht&_nc_oc=AdmxJKtHk1VSSq-bmtbX14qO5CqQRVaxIMlnXgEZKNO8E6XMUh8mbpnZZ8X20HIMHZw&_nc_zt=23&_nc_ht=scontent.fnbo18-1.fna&_nc_gid=zwUam4vHrDO1Rug8pyK-Rw&oh=00_AfsY_0eFVZKbuewuSJciF6Vqjh5jiElZvxhQ4T6UjMTv7g&oe=698B4FDA" alt="Logo" />
                </div>
                <div className="card">
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    </h4>
                  <img src="\IMAGES\ccccc.png" alt="" />
                </div>
            </div>
        </div>
    )
}
export default Home;
