import React from "react";
import NotificationManager from "./NotificationManager";

const LessonPlan = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 py-20">
    <h1 className="text-2xl text-gray-300 font-bold mb-4">برنامه درسی</h1>

    {/* Notification Management Section */}
    <div className="w-full max-w-2xl">
      <NotificationManager />
    </div>

    {/* Coming Soon Section */}
    <div className="text-center mt-8">
      <p className="text-lg text-gray-400">
        سایر امکانات برنامه درسی به زودی...
      </p>
    </div>
  </div>
);

export default LessonPlan;
