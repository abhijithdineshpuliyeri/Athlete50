import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { signIn } from "@/lib/auth";
import { googleOAuthEnabled } from "@/lib/env";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  async function login(formData: FormData) {
    "use server";

    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/dashboard",
    });
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-black">
            <Dumbbell className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl">Enter ATHLETE50</CardTitle>
          <CardDescription>Sign in to continue your 50-day transformation.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={login} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required minLength={8} />
            </div>
            <Button className="w-full" type="submit">
              Sign In
            </Button>
          </form>
          {googleOAuthEnabled ? (
            <form
              action={async () => {
                "use server";
                await signIn("google", { redirectTo: "/dashboard" });
              }}
              className="mt-3"
            >
              <Button className="w-full" type="submit" variant="secondary">
                Continue with Google
              </Button>
            </form>
          ) : null}
          <p className="mt-5 text-center text-sm text-muted">
            New here?{" "}
            <Link className="font-semibold text-primary" href="/register">
              Create an account
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
