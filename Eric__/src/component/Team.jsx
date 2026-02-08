import { Users, User } from 'lucide-react';

function Team({ data }) {
    return (
        <div className="team">
            <div className="centered-content">
                <h3 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <Users size={28} />
                    {data?.title || "Our Team"}
                </h3>
                <p>{data?.description}</p>
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    <li style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
                        <User size={18} /> <strong>Principal:</strong> Mr. Eric M.
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
                        <User size={18} /> <strong>Vice Principal:</strong> Ms. Sarah K.
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
                        <User size={18} /> <strong>Head of Technical Dept:</strong> Mr. John D.
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
                        <User size={18} /> <strong>Head of Science Dept:</strong> Mrs. Jane S.
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default Team;
