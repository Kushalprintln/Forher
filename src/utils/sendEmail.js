const sendEmail = async ({ bookedBy, date, time }) => {
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    const kushalEmail = import.meta.env.VITE_KUSHAL_EMAIL;
    const herEmail = import.meta.env.VITE_HER_EMAIL;

    if (!accessKey) {
        throw new Error("Web3Forms access key is missing.");
    }

    if (!kushalEmail || !herEmail) {
        throw new Error("Email addresses are missing.");
    }

    const formattedDate = new Date(`${date}T${time}`).toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        }
    );

    const formattedTime = new Date(`${date}T${time}`).toLocaleTimeString(
        "en-IN",
        {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        }
    );

    const isKushalBooking = bookedBy === "kushal";

    const subject = isKushalBooking
        ? "🚨 Kushal has officially decided to take you out ❤️"
        : "🚨 She has officially agreed to let Kushal take her out ❤️";

    const message = isKushalBooking
        ? `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        ❤️ DATE ALERT ❤️
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Kushal has made an extremely important decision.

He wants to take you out. 🥹❤️

And apparently he has decided that simply saying
"I want to take you out" wasn't romantic enough...

So he went ahead and BOOKED IT. 😌

📅 Date:
${formattedDate}

⏰ Time:
${formattedTime}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Dear beautiful human,

You are officially required to show up looking
as cute as you possibly can.

Kushal will handle the rest. ❤️

Expect:
✨ Good food
✨ Lots of talking
✨ Excessive smiling
✨ Probably too many pictures
✨ Some completely unnecessary flirting
✨ And one boyfriend who is VERY happy to have you

Also...

There will be absolutely NO cancellation allowed
unless you have a legally valid excuse approved by
the Department of Boyfriend Affairs. 😂

And unfortunately...

The department currently consists of Kushal.

So yeah.

Good luck. 😌❤️

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Kushal wants to take you out.

But more importantly...

Kushal wants to spend some beautiful time
with his favorite person.

See you on our date. ❤️

— Kushal`

    : `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        💕 SHE SAID YES 💕
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

THIS IS NOT A DRILL.

She has officially decided that
Kushal gets to take her out. 😭❤️

SHE BOOKED THE DATE.

📅 Date:
${formattedDate}

⏰ Time:
${formattedTime}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Kushal...

Your girl has spoken.

Your mission is now very simple:

1. Show up.
2. Look decent.
3. Make her laugh.
4. Feed her something delicious.
5. Give her lots of attention.
6. Do NOT annoy her too much. 😂
7. Actually... number 6 may be impossible.

Most importantly...

MAKE THIS DATE WORTH BOOKING. ❤️

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

To the girl who just booked this:

Congratulations. 🥰

You have successfully unlocked:

❤️ Boyfriend Time
🍕 Food
😂 Stupid jokes
📸 Way too many pictures
🥰 Unlimited attention
💗 Random affection
😌 And probably Kushal saying
   "You look really pretty" approximately 47 times.

There is only one problem...

You are now officially going on a date
with the person who made an entire website
because he wanted to make you stop being angry with him. 😂❤️

So...

You better be ready.

Kushal wants to take you out. ❤️

And he really, really wants to see you smile.

— Your favorite idiot,
  Kushal ❤️
`;

const formData = new FormData();

formData.append("access_key", accessKey);

// Both people receive the email.
formData.append(
    "email",
    `${kushalEmail}, ${herEmail}`
);

formData.append("subject", subject);
formData.append("from_name", "Our Little Love Story");
formData.append("replyto", kushalEmail);
formData.append("message", message);

const response = await fetch(
    "https://api.web3forms.com/submit",
    {
        method: "POST",
        body: formData,
    }
);

const result = await response.json();

if (!result.success) {
    throw new Error(
        result.message || "Failed to send the date confirmation."
    );
}

return result;
};

export default sendEmail;