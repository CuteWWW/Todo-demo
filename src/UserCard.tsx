type UserCardProps = {
    name: string;
    job: string;
  };

  function UserCard({ name, job }: UserCardProps) {
    return (
      <div>
        <h2>{name}</h2>
        <p>{job}</p>
      </div>
    );
  }

  export default UserCard