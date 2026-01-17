import { SignIn } from "@clerk/nextjs";

function page() {
  return (
    <div className="">
      <SignIn />
    </div>
  );
}

export default page;
