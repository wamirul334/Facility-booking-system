const facilities = [
  {
    name: "Main Hall",
    location: "Ground Floor",
    capacity: 120,
    status: "Available",
  },
  {
    name: "Meeting Room A",
    location: "Level 2",
    capacity: 16,
    status: "Available",
  },
  {
    name: "Computer Lab",
    location: "Level 3",
    capacity: 34,
    status: "In use",
  },
];

const bookings = [
  {
    facility: "Meeting Room A",
    organizer: "Aina Rahman",
    date: "Today",
    time: "10:00 AM - 11:30 AM",
    status: "Approved",
  },
  {
    facility: "Main Hall",
    organizer: "Student Council",
    date: "Tomorrow",
    time: "2:00 PM - 4:00 PM",
    status: "Pending",
  },
  {
    facility: "Computer Lab",
    organizer: "ICT Club",
    date: "Jun 24",
    time: "9:00 AM - 12:00 PM",
    status: "Approved",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f7f4] text-[#1f2a24]">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-8 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-5 border-b border-[#d9ded4] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#547060]">
              Facility Booking System
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-[#18221c] sm:text-5xl">
              Book rooms without the back-and-forth.
            </h1>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center md:min-w-80">
            <div className="border border-[#d9ded4] bg-white p-4">
              <p className="text-2xl font-semibold">3</p>
              <p className="mt-1 text-xs text-[#68756c]">Facilities</p>
            </div>
            <div className="border border-[#d9ded4] bg-white p-4">
              <p className="text-2xl font-semibold">2</p>
              <p className="mt-1 text-xs text-[#68756c]">Available</p>
            </div>
            <div className="border border-[#d9ded4] bg-white p-4">
              <p className="text-2xl font-semibold">1</p>
              <p className="mt-1 text-xs text-[#68756c]">Pending</p>
            </div>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="border border-[#d9ded4] bg-white p-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold">Facilities</h2>
              <button className="border border-[#1f2a24] px-4 py-2 text-sm font-medium text-[#1f2a24]">
                Add facility
              </button>
            </div>

            <div className="mt-5 grid gap-4">
              {facilities.map((facility) => (
                <article
                  className="grid gap-4 border border-[#e2e6de] p-4 sm:grid-cols-[1fr_auto]"
                  key={facility.name}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold">{facility.name}</h3>
                      <span
                        className={`px-2 py-1 text-xs font-medium ${
                          facility.status === "Available"
                            ? "bg-[#dce9dd] text-[#245436]"
                            : "bg-[#f2dfcf] text-[#7a3f1d]"
                        }`}
                      >
                        {facility.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#657166]">
                      {facility.location} · Capacity {facility.capacity}
                    </p>
                  </div>
                  <button className="h-10 border border-[#d9ded4] px-4 text-sm font-medium">
                    Select
                  </button>
                </article>
              ))}
            </div>
          </section>

          <section className="border border-[#d9ded4] bg-white p-5">
            <h2 className="text-xl font-semibold">New booking</h2>
            <form className="mt-5 grid gap-4">
              <label className="grid gap-2 text-sm font-medium">
                Facility
                <select className="h-11 border border-[#cfd6ca] bg-white px-3 text-sm">
                  {facilities.map((facility) => (
                    <option key={facility.name}>{facility.name}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-sm font-medium">
                Your name
                <input
                  className="h-11 border border-[#cfd6ca] px-3 text-sm"
                  placeholder="Enter organizer name"
                  type="text"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">
                  Start
                  <input
                    className="h-11 border border-[#cfd6ca] px-3 text-sm"
                    type="datetime-local"
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  End
                  <input
                    className="h-11 border border-[#cfd6ca] px-3 text-sm"
                    type="datetime-local"
                  />
                </label>
              </div>

              <label className="grid gap-2 text-sm font-medium">
                Purpose
                <textarea
                  className="min-h-24 border border-[#cfd6ca] px-3 py-2 text-sm"
                  placeholder="Short reason for the booking"
                />
              </label>

              <button className="h-11 bg-[#1f2a24] px-4 text-sm font-semibold text-white">
                Request booking
              </button>
            </form>
          </section>
        </div>

        <section className="border border-[#d9ded4] bg-white p-5">
          <h2 className="text-xl font-semibold">Recent bookings</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#d9ded4] text-[#657166]">
                  <th className="py-3 pr-4 font-medium">Facility</th>
                  <th className="py-3 pr-4 font-medium">Organizer</th>
                  <th className="py-3 pr-4 font-medium">Date</th>
                  <th className="py-3 pr-4 font-medium">Time</th>
                  <th className="py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr className="border-b border-[#edf0ea]" key={booking.facility}>
                    <td className="py-4 pr-4 font-medium">{booking.facility}</td>
                    <td className="py-4 pr-4 text-[#4c594f]">{booking.organizer}</td>
                    <td className="py-4 pr-4 text-[#4c594f]">{booking.date}</td>
                    <td className="py-4 pr-4 text-[#4c594f]">{booking.time}</td>
                    <td className="py-4">
                      <span
                        className={`px-2 py-1 text-xs font-medium ${
                          booking.status === "Approved"
                            ? "bg-[#dce9dd] text-[#245436]"
                            : "bg-[#fff1c7] text-[#725510]"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </main>
  );
}
