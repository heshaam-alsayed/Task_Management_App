import LoginForm from "@/components/login/LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {

  const params = await searchParams;
  return (
    <div className="flex items-center  justify-center md:mb-20 ">
      <LoginForm redirect={params.redirect} />
    </div>
  );

}
