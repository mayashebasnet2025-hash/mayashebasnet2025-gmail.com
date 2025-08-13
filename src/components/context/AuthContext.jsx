  import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useFirst } from "./FirstContext";

const ProtectedRouteUser = () => {
  const { isAuthenticated } = useFirst();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [ isAuthenticated, navigate]);

  // if (isLoading) {
  //   console.log("user route vitra")

  //   return (
  //     <div className="flex items-center justify-center min-h-screen">
  //       <span className="inline-block animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-[#2563eb]"></span>
  //     </div>
  //   );
  // }

  if (!isAuthenticated) return null;

  return <Outlet />;
};

export default ProtectedRouteUser;