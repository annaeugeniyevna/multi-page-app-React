import { useQuery } from "@tanstack/react-query";

const Users = () => {
    const {data, isLoading, isError} = useQuery({
        queryKey: ["users"],
        queryFn: () =>
            fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json()),
    });

    if (isLoading) return <p className="text-center mt-10">Завантаження...</p>;
    if (isError) return <p className="text-center mt-10 text-red-500">Помилка!</p>;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-center mb-6">Користувачі</h1>
            <ul className="max-w-md mx-auto">
                {data.map((user) => (
                    <li key={user.id} className="border p-4 rounded mb-3">
                        <p className="font-bold">{user.name}</p>
                        <p className="text-gray-500">{user.email}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Users;