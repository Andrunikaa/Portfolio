import "../index.css";
interface HeroProps {
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

export default function Hero({ name, role, bio, avatar }: HeroProps) {
  return (
    <div className="hero">
      <div className="hero__container">
        <img className="hero__image" src={avatar} alt={name} />
      </div>
      <h1 className="hero__name">{name}</h1>
      <p className="hero__role">{role}</p>
      <p className="hero__bio">{bio}</p>
    </div>
  );
}
