const facilities = [
  "Dewan Berunai",
  "Dewan Pulai",
  "Dewan Besar",
  "Dewan Seri Inang",
  "Makmal Komputer 2",
  "Greenscreen",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f6f9] text-[#071b33]">
      <header className="border-b border-[#d8dee8] bg-white px-5 py-4">
        <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
          IPGK Perlis Facility Booking & Attendee Identification Management System
        </h1>

        <p className="mt-1 text-lg text-[#536983] sm:text-xl">
          Self-service booking, attendee registration, approval workflow and
          security verification.
        </p>

        <div className="mt-4 rounded-md border border-[#d8dee8] bg-[#f8fafc] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-semibold">
              Booking Reference:
              <span className="ml-2 text-[#0b5cab]">
                BK-IPGK-2026-001
              </span>
            </p>

            <p className="font-semibold">
              Status:
              <span className="ml-2 text-[#b44e00]">
                Pending Approval
              </span>
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-[1700px] gap-8 px-5 py-9 lg:grid-cols-[1.2fr_0.8fr]">

        {/* BOOKING FORM */}
        <section className="rounded-lg border border-[#cfd8e6] bg-white p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">Booking Request</h2>

            <span className="rounded-full bg-[#fff2e7] px-4 py-2 text-base font-bold text-[#b44e00]">
              Pending Approval
            </span>
          </div>

          <form className="mt-8 grid gap-5">

            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-lg font-bold">
                Facility
                <select className="h-14 rounded-md border border-[#cfd8e6] bg-white px-4 text-lg font-semibold text-black">
                  <option>Select facility</option>

                  {facilities.map((facility) => (
                    <option key={facility}>{facility}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2 text-lg font-bold">
                Date
                <input
                  type="date"
                  className="h-14 rounded-md border border-[#cfd8e6] px-4 text-lg font-semibold text-black"
                />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-lg font-bold">
                Start Time
                <input
                  type="time"
                  className="h-14 rounded-md border border-[#cfd8e6] px-4 text-lg font-semibold text-black"
                />
              </label>

              <label className="grid gap-2 text-lg font-bold">
                End Time
                <input
                  type="time"
                  className="h-14 rounded-md border border-[#cfd8e6] px-4 text-lg font-semibold text-black"
                />
              </label>
            </div>

            <label className="grid gap-2 text-lg font-bold">
              Purpose of Event
              <textarea
                className="min-h-32 rounded-md border border-[#cfd8e6] px-4 py-3 text-lg font-semibold text-black"
                placeholder="Example: Seminar, workshop, training, meeting, recording session"
              />
            </label>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-lg font-bold">
                Organizer Name
                <input className="h-14 rounded-md border border-[#cfd8e6] px-4 text-lg" />
              </label>

              <label className="grid gap-2 text-lg font-bold">
                Organizer IC Number
                <input
                  placeholder="990101-14-1234"
                  className="h-14 rounded-md border border-[#cfd8e6] px-4 text-lg"
                />
              </label>

              <label className="grid gap-2 text-lg font-bold">
                Organizer Email
                <input
                  type="email"
                  className="h-14 rounded-md border border-[#cfd8e6] px-4 text-lg"
                />
              </label>

              <label className="grid gap-2 text-lg font-bold">
                Organizer Contact
                <input
                  type="tel"
                  className="h-14 rounded-md border border-[#cfd8e6] px-4 text-lg"
                />
              </label>
            </div>

            <label className="grid gap-2 text-lg font-bold">
              Bulk Attendee Upload
              <input
                type="file"
                className="h-14 rounded-md border border-[#cfd8e6] px-4 py-3 text-lg file:mr-3 file:rounded file:border file:border-[#9aa8ba] file:bg-white file:px-3 file:py-1"
              />
            </label>

            {/* ATTENDEE SECTION */}
            <section className="mt-2 rounded-md border border-[#d8dee8] bg-[#f8fafc] p-5">
              <h3 className="text-xl font-bold">
                Manual Attendee Registration
              </h3>

              <div className="mt-4 grid gap-4 md:grid-cols-4">
                <label className="grid gap-2 text-base font-bold">
                  Attendee Name
                  <input className="h-12 rounded-md border border-[#cfd8e6] bg-white px-3 text-base" />
                </label>

                <label className="grid gap-2 text-base font-bold">
                  ID / IC
                  <input className="h-12 rounded-md border border-[#cfd8e6] bg-white px-3 text-base" />
                </label>

                <label className="grid gap-2 text-base font-bold">
                  Role
                  <select className="h-12 rounded-md border border-[#cfd8e6] bg-white px-3 text-base">
                    <option>Student</option>
                    <option>Staff</option>
                    <option>Speaker</option>
                    <option>External Guest</option>
                  </select>
                </label>

                <label className="grid gap-2 text-base font-bold">
                  Contact Number
                  <input className="h-12 rounded-md border border-[#cfd8e6] bg-white px-3 text-base" />
                </label>
              </div>

              <button
                type="button"
                className="mt-4 rounded-md bg-[#0b5cab] px-5 py-3 text-base font-bold text-white"
              >
                Add Attendee
              </button>
            </section>

            <button className="mt-2 h-14 rounded-md bg-[#071b33] px-5 text-lg font-bold text-white">
              Submit Booking Request
            </button>
          </form>
        </section>

        {/* SECURITY VIEW */}
        <section className="rounded-lg border border-[#cfd8e6] bg-white p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">
              Security Identification View
            </h2>

            <span className="rounded-full bg-[#e2faef] px-4 py-2 text-base font-bold text-[#008348]">
              Approved List
            </span>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-lg font-bold">
              Search Date
              <input
                type="date"
                className="h-14 rounded-md border border-[#cfd8e6] px-4 text-lg font-semibold text-black"
              />
            </label>

            <label className="grid gap-2 text-lg font-bold">
              Facility
              <select className="h-14 rounded-md border border-[#cfd8e6] bg-white px-4 text-lg font-semibold text-black">
                <option>All facilities</option>

                {facilities.map((facility) => (
                  <option key={facility}>{facility}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#d5deeb] text-[#536983]">
                  <th className="py-3">NAME</th>
                  <th className="py-3">ID / IC</th>
                  <th className="py-3">ROLE</th>
                  <th className="py-3">STATUS</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="py-4">Ahmad Bin Ali</td>
                  <td className="py-4">990101-14-1234</td>
                  <td className="py-4">Student</td>
                  <td className="py-4">
                    <span className="rounded bg-green-100 px-2 py-1 text-green-700">
                      Approved
                    </span>
                  </td>
                </tr>

                <tr>
                  <td className="py-4">Nur Aisyah</td>
                  <td className="py-4">000505-07-5678</td>
                  <td className="py-4">Staff</td>
                  <td className="py-4">
                    <span className="rounded bg-yellow-100 px-2 py-1 text-yellow-700">
                      Pending
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </section>

      {/* ADMIN PANEL */}
      <section className="mx-auto max-w-[1700px] px-5 pb-10">
        <section className="rounded-lg border border-[#cfd8e6] bg-white p-7">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              Admin Approval Panel
            </h2>

            <span className="rounded-full bg-[#eef6ff] px-4 py-2 font-bold text-[#0b5cab]">
              Admin Access
            </span>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="py-3 text-left">Booking Ref</th>
                  <th className="py-3 text-left">Facility</th>
                  <th className="py-3 text-left">Organizer</th>
                  <th className="py-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="py-4">BK-IPGK-2026-001</td>
                  <td className="py-4">Dewan Besar</td>
                  <td className="py-4">Ahmad Bin Ali</td>

                  <td className="py-4 flex gap-2">
                    <button className="rounded bg-green-600 px-4 py-2 text-white">
                      Approve
                    </button>

                    <button className="rounded bg-red-600 px-4 py-2 text-white">
                      Reject
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </main>
  );
}