export default function Info() {
    return (
        <header>
            <div id="infoSection">
                <img src="/profile.jpg" id="profileImg" />
                <h1>Thuthukani Ngubane</h1>
                <p id="profileP">Front End Developer</p>
                <p className="text">ThuthukaniNgubane.website</p>
            </div>
            <div id="btnSection">
                <button><img className="buttonImg" src="/email.png"/><p>Email</p></button>
                <button><img className="buttonImg" src="/linkedin.png"/><p>LinkedIn</p></button>
            </div>
        </header>
    )
}