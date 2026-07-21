// Card atom - a simple white box with rounded corners and shadow
// Used as a wrapper for stats and other content

type CardProps = {
  children: React.ReactNode;
};

export default function Card({ children }: CardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      {children}
    </div>
  );
}
