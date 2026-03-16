export default function App() {
  const people = [
    {
      name: "Lena Carter",
      image: "https://i.pravatar.cc/300?img=5",
      bio: "Frontend developer who loves building interactive web experiences and experimenting with modern JavaScript frameworks.",
      links: [
        "https://github.com/lenacarter",
        "https://linkedin.com/in/lenacarter",
        "https://lenacarter.dev",
      ],
    },
    {
      name: "Omar Hassan",
      image: "https://i.pravatar.cc/300?img=12",
      bio: "UI/UX designer focused on creating clean, user-friendly interfaces and improving digital product experiences.",
      links: [
        "https://dribbble.com/omarhassan",
        "https://linkedin.com/in/omarhassan",
        "https://omar-designs.com",
      ],
    },
    {
      name: "Sofia Martinez",
      image: "https://i.pravatar.cc/300?img=32",
      bio: "Full-stack developer passionate about scalable applications, open source, and mentoring junior developers.",
      links: [
        "https://github.com/sofiamartinez",
        "https://linkedin.com/in/sofiamartinez",
        "https://sofiam.dev",
      ],
    },
  ];
  return (
    <ul>
      {people.map((person) => (
        <li key={person.name}>
          <ProfileCard
            name={person.name}
            image={person.image}
            bio={person.bio}
            links={person.links}
          />
        </li>
      ))}
    </ul>
  );
}
function ProfileCard({ name, image, bio, links }) {
  return (
    <div>
      <img
        src={image}
        alt={`${name}'s profile`}
      />
      <h2>{name}</h2>
      <p>{bio}</p>
      <div>
        {links.map((link) => (
          <a
            key={link}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}
