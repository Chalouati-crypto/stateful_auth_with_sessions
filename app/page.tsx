import Link from "next/link";

export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen flex-col">
      <h1>Welcome to stateful auth</h1>
      <h3>
        Try to navigate to a protected route{" "}
        <Link className="underline text-amber-600" href={"/dashboard"}>
          Here
        </Link>
      </h3>
      <div className="gap-4 flex flex-col mt-10">
        <h3 className="underline cursor-pointer text-center">Sign in</h3>
        <h3 className="underline cursor-pointer text-center">Sign up</h3>
      </div>
    </div>
  );
}
