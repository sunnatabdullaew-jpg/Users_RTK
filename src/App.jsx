import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "./reducer/AppReduce";

const App = () => {
  const { users, loading, error } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUser());
  }, [dispatch]);

  console.log(users, loading, error);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error occurred {error}</div>;
  }

  return (
    <div className="w-200 h-screen p-4 flex flex-wrap  flex-row gap-4 justify-center items-center">
      {users?.map((item) => (
        <div key={item.name} className="border p-5 rounded shadow">
          <h2 className="text-xl font-bold">{item.name}</h2>
          <p className="text-gray-600">{item.email}</p>
          <p className="text-gray-600">{item.phone}</p>
          <p className="text-gray-600">{item.website}</p>
          <p className="text-gray-600">{item.company.name}</p>
          <p className="text-gray-600">{item.address.city}</p>
          <p className="text-gray-600">{item.address.street}</p>
          <p className="text-gray-600">{item.address.suite}</p>
        </div>
      ))}
    </div>
  );
};

export default App;