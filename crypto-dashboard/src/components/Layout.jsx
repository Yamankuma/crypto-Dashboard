import Header from "./Header";
import Sidebar from "./Sidebar";
import "./Layout.css";

function Layout({ children }) {
  return (
    <>
      <Sidebar />
      <Header />
      <div className="content">{children}</div>
    </>
  );
}

export default Layout;
