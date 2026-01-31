import Image from "next/image";

export default async function ProfilePage({params}) {

  const slug = await params;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <p>I am slug</p>      
    </div>
  );
}
