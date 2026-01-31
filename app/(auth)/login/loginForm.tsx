'use client'
import { Button, Card, CardBody, CardHeader, Input } from "@heroui/react";
// import { CardBody, CardHeader } from '@nextui-org/react'
// import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
// import { Input } from "@heroui/input";
// import { Button } from "@heroui/react";
// import { Button } from "@heroui/button";
// import { Button } from "@heroui-org/button";
// @nextui-org
import React from "react";
import { GiPadlock } from "react-icons/gi";

export default function LoginForm() {
  return (
    // <Card className="w-2/5 mx-auto">
    //   <CardHeader className="flex flex-col items-center justify-center">
    //     <div className="flex flex-col gap-2 items-center text-secondary">
    //       <div className="flex flex-row items-center gap-3">
    //         <GiPadlock size={30} />
    //         <h1 className="text-3xl font-semibold">Login</h1>
    //       </div>
    //       <p className="text-neutral-500">Welcome back to Vawina Coaching</p>
    //     </div>
    //   </CardHeader>
    //   <CardBody>
    //     <form action="">
    //         <div className="space-y-4">
    //             <Input 
    //                 label="Email"
    //                 variant="bordered"
    //                 placeholder="Enter your email" />

    //         </div>
    //     </form>

    //       <Button color="primary" variant="flat">
    //     Flat
    //   </Button>
    //   <Button color="primary" variant="ghost">
    //     Ghost
    //   </Button>
    //   <Button color="primary" variant="shadow">
    //     Shadow
    //   </Button>
    //   </CardBody>
    // </Card>








  
<div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
  <div className="sm:mx-auto sm:w-full sm:max-w-sm">
    <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="Your Company" className="mx-auto h-10 w-auto" />
    <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Sign in to your account</h2>
  </div>

  <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
    <form action="#" method="POST" className="space-y-6">
      <div>
        <label for="email" className="block text-sm/6 font-medium text-gray-400">Email address</label>
        <div className="mt-2">
          <input id="email" type="email" name="email" required autocomplete="email" className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-blue-500/50 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label for="password" className="block text-sm/6 font-medium text-gray-400">Password</label>
          <div className="text-sm">
            <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">Forgot password?</a>
          </div>
        </div>
        <div className="mt-2">
          <input id="password" type="password" name="password" required autocomplete="current-password" className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-blue-500/50 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <button type="submit" className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Sign in</button>
      </div>
    </form>

    <p className="mt-10 text-center text-sm/6 text-gray-400">
      Not a member? 
      <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">  Sign up</a>
    </p>
  </div>
</div>

  );
}
