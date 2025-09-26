import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import CardList from "@/components/cardList";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";
import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import EditUser from "@/components/EditUser";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import UserLineChart from "@/components/UserLineChart";

const SingleUserPage = () => {
  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">DashBoard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/components">Users</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>John Doe</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-4 flex flex-col xl:flex-row gap-8">
        {/* left  */}
        <div className="w-full xl:w-1/3 space-y-6">
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h1 className="text-xl font-semibold">Achievements</h1>
            <div className="mt-4 flex gap-4">
              <HoverCard>
                <HoverCardTrigger asChild>
                  <BadgeCheck
                    size={32}
                    className="rounded-full bg-blue-500/30 border-1 border-blue-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Verified User</h1>
                  <p className="text-muted-foreground text-sm">
                    This is a verified user by admin.
                  </p>
                </HoverCardContent>
              </HoverCard>

              <HoverCard>
                <HoverCardTrigger asChild>
                  <Shield
                    size={32}
                    className="rounded-full bg-green-500/30 border-1 border-green-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Admin</h1>
                  <p className="text-muted-foreground text-sm">
                    Admins have access to all features.
                  </p>
                </HoverCardContent>
              </HoverCard>

              <HoverCard>
                <HoverCardTrigger asChild>
                  <Citrus
                    size={32}
                    className="rounded-full bg-orange-500/30 border-1 border-orange-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Popular</h1>
                  <p className="text-muted-foreground text-sm">
                    The user has been popular in the community.
                  </p>
                </HoverCardContent>
              </HoverCard>

              <HoverCard>
                <HoverCardTrigger asChild>
                  <Candy
                    size={32}
                    className="rounded-full bg-yellow-500/30 border-1 border-yellow-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Awarded</h1>
                  <p className="text-muted-foreground text-sm">
                    This user has been awarded for their contributions.
                  </p>
                </HoverCardContent>
              </HoverCard>
            </div>
          </div>
          <div className="bg-primary-foreground p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold">User Information</h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Edit Profile</Button>
                </SheetTrigger>
                <EditUser />
              </Sheet>
            </div>
            <div className="mt-4 space-y-4">
              <div className="flex flex-col gap-2">
                <h1 className="text-sm text-muted-foreground">
                  Profile Completion
                </h1>
                <Progress value={60} />
              </div>
              <div className="flex gap-2 items-center">
                <span className="font-semibold">Username: </span>
                <span className="text-muted-foreground">John Doe</span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="font-semibold">Email: </span>
                <span className="text-muted-foreground">
                  johndoe@example.com
                </span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="font-semibold">Member Since: </span>
                <span className="text-muted-foreground">January 2022</span>
              </div>
              <div className="flex gap-2 items-center">
                <span className="font-semibold">Phone: </span>
                <span className="text-muted-foreground">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Location: </span>
                <span className="text-muted-foreground">New York, USA</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">Role: </span>
                <Badge>Admin</Badge>
              </div>
            </div>
          </div>
          <div className="bg-primary-foreground p-4 rounded-lg">
            <CardList title="Popular Content" />
          </div>
        </div>
        {/* right */}
        <div className="w-full xl:w-2/3 space-y-6">
          <div className="bg-primary-foreground p-4 rounded-lg space-y-2">
            <div className="flex gap-2 items-center">
              <Avatar className="size-12">
                <AvatarImage src="https://avatars.githubusercontent.com/u/1486366" />
                <AvatarFallback>John Doe</AvatarFallback>
              </Avatar>
              <h1 className="text-xl font-semibold">John Doe</h1>
            </div>
            <p className="text-muted-foreground">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Est
              obcaecati rerum eum, eos architecto dolore doloremque recusandae,
              ipsa voluptate ab possimus? Placeat officiis voluptate dolorem,
              iste illo odit odio facere!
            </p>
          </div>
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h1 className="text-lg text-semibold">User Activity</h1>
            <UserLineChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleUserPage;
