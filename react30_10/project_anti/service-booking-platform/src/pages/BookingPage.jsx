import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin } from 'lucide-react';
import { EmptyState } from '../components/EmptyState';
import { useAuth } from '../hooks/useAuth';
import { usePlatform } from '../hooks/usePlatform';
import { ROLES, TIME_SLOTS } from '../utils/constants';
import { formatCurrency } from '../utils/formatters';
import { validateFutureOrTodayDate, validateRequired } from '../utils/validators';

export function BookingPage() {
  const { serviceId } = useParams();
  const { currentUser } = useAuth();
  const { services, users, categories, createBooking, showToast } = usePlatform();
  const navigate = useNavigate();

  const service = useMemo(() => services.find((s) => s.id === serviceId), [services, serviceId]);
  const provider = useMemo(
    () => (service ? users.find((u) => u.id === service.providerId) : null),
    [users, service]
  );
  const category = useMemo(
    () => (service ? categories.find((c) => c.id === service.categoryId) : null),
    [categories, service]
  );

  const todayIso = new Date().toISOString().split('T')[0];

  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [address, setAddress] = useState(() => {
    if (currentUser?.address && currentUser?.pincode) {
      return `${currentUser.address}, ${currentUser.location} - ${currentUser.pincode}`;
    }
    return currentUser?.address || '';
  });
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});

  if (!service || !provider) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="Service not available for booking"
          description="We could not locate the selected service."
          action={
            <Link
              to="/services"
              className="bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FFFFFF]"
            >
              Browse Services
            </Link>
          }
        />
      </div>
    );
  }

  const isCustomer = currentUser?.role === ROLES.CUSTOMER;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isCustomer) return;

    const nextErrors = {
      date: validateFutureOrTodayDate(date),
      timeSlot: validateRequired(timeSlot, 'Time slot'),
      address: validateRequired(address, 'Service address'),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const created = createBooking({
      serviceId: service.id,
      customerId: currentUser.id,
      providerId: provider.id,
      date,
      timeSlot,
      address: address.trim(),
      notes: notes.trim(),
      price: Number(service.price),
    });

    showToast(`Booking ${created.id} submitted.`);
    navigate('/customer/bookings');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F7F7F7] py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/services/${service.id}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#737373] hover:text-[#171717]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Service Details</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
              Schedule Appointment
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#171717]">
              Confirm your booking details
            </h1>

            {!isCustomer ? (
              <div className="mt-6 border border-[#171717] bg-[#F7F7F7] p-5 text-sm text-[#171717]">
                You are currently signed in as a <strong>{currentUser?.role}</strong>. Please
                sign in with a Customer account to place service bookings.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                <div>
                  <label htmlFor="booking-date" className="block text-xs font-medium text-[#171717]">
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                  {errors.date && <p className="mt-1 text-xs text-[#171717]">{errors.date}</p>}
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#171717]">
                    Arrival Time Window
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {TIME_SLOTS.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`border px-3 py-2 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#171717] bg-[#171717] text-[#FFFFFF]'
                              : 'border-[#E5E5E5] bg-[#FFFFFF] text-[#171717] hover:bg-[#F2F2F2]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p className="mt-1 text-xs text-[#171717]">{errors.timeSlot}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-address"
                    className="block text-xs font-medium text-[#171717]"
                  >
                    Service Street Address
                  </label>
                  <input
                    id="booking-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={`e.g. 24 Anna Salai, Teynampet, ${service.location} - 600018`}
                    className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                  {errors.address && <p className="mt-1 text-xs text-[#171717]">{errors.address}</p>}
                </div>

                <div>
                  <label htmlFor="booking-notes" className="block text-xs font-medium text-[#171717]">
                    Issue Description / Access Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows="3"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share gate codes, symptoms, or model numbers if helpful..."
                    className="mt-1.5 w-full border border-[#E5E5E5] px-3.5 py-2.5 text-sm outline-none focus:border-[#171717]"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 bg-[#171717] px-5 py-3 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Confirm Booking Request</span>
                </button>
              </form>
            )}
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-5">
            <div className="border border-[#E5E5E5] bg-[#FFFFFF] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
                Order Summary
              </p>
              <span className="mt-3 inline-block border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-0.5 text-xs text-[#737373]">
                {category?.name}
              </span>
              <h2 className="mt-3 text-lg font-semibold text-[#171717]">{service.title}</h2>
              <p className="mt-1 text-xs text-[#737373]">
                Provided by {provider.businessName || provider.name}
              </p>

              <div className="mt-5 space-y-2.5 border-t border-[#E5E5E5] pt-4 text-xs text-[#737373]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    Location
                  </span>
                  <span className="font-medium text-[#171717]">{service.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    Duration
                  </span>
                  <span className="font-medium text-[#171717]">{service.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Selected Slot</span>
                  <span className="font-medium text-[#171717]">
                    {date} · {timeSlot}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E5E5E5] pt-4">
                <span className="text-sm font-medium text-[#171717]">Total Due Upon Service</span>
                <span className="text-2xl font-bold text-[#171717]">
                  {formatCurrency(service.price)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
