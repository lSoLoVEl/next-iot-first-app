export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            <h1 className="text-center text-green-600 font-bold">
                HI HI HI
            </h1>
            {children}
            <h1 className="text-center text-green-600 font-bold">
                HO HO HO
            </h1>
        </section>
    );
}