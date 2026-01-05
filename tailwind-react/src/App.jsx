export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Navigation Bar */}
      <nav className="bg-white shadow p-4 flex flex-col md:flex-row md:space-x-6">
        <a className="hover:text-blue-600">Home</a>
        <a className="hover:text-blue-600">Features</a>
        <a className="hover:text-blue-600">Contact</a>
      </nav>

      {/* Hero Section */}
      <section className="p-6 text-center">
        <h2 className="font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent
                       text-xl md:text-3xl lg:text-5xl">
          Tailwind CSS React Assignment
        </h2>

        <img
          src="https://via.placeholder.com/300"
          className="mx-auto mt-6 rounded-lg shadow-lg transform hover:scale-105 transition duration-300"
        />
      </section>

      {/* Button Styling */}
      <div className="text-center my-6">
        <button className="px-6 py-2 rounded bg-gray-200 hover:bg-gray-300 active:bg-gray-400 transition">
          Click Me
        </button>
      </div>

      {/* List Styling */}
      <ul className="list-disc list-inside pl-5 max-w-md mx-auto">
        <li className="hover:text-blue-600">Feature One</li>
        <li className="hover:text-blue-600">Feature Two</li>
        <li className="hover:text-blue-600">Feature Three</li>
      </ul>

      {/* Card Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {[1,2,3,4,5,6].map((item) => (
          <div key={item} className="bg-white rounded-lg shadow p-4">
            <img src="https://via.placeholder.com/150" className="rounded mb-3" />
            <h3 className="font-bold">Card Title</h3>
            <p className="text-gray-600 text-sm mb-3">This is a description.</p>
            <button className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600">
              Read More
            </button>
          </div>
        ))}
      </section>

      {/* Table Section */}
      <section className="p-6 overflow-x-auto">
        <table className="w-full border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Role</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {["A","B","C","D"].map((row, i) => (
              <tr key={i} className={`${i % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-gray-100`}>
                <td className="border p-2">User {row}</td>
                <td className="border p-2">Developer</td>
                <td className="border p-2">Active</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Contact Form */}
      <section className="p-6 max-w-md mx-auto">
        <form className="bg-white shadow rounded p-4 space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
            Submit
          </button>
        </form>
      </section>

    </div>
  );
}
