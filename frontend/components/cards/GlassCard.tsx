interface Props {
  children: React.ReactNode;
}

export default function GlassCard({
  children,
}: Props) {

  return (

    <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-8 border border-white">

      {children}

    </div>

  );

}