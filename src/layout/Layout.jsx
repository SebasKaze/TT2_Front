import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"

export default function Layout({ children }) {
  return (
    <>
      <Sidebar />
      <div className="ml-64">
        <Navbar />
        <main 
          className="pt-24 px-10 min-h-screen p-3"
          style={{ backgroundColor: "#fffaf7" }}
        >
          {children}
        </main>
      </div>
    </>
  )
}