export default function CompanyInternshipsPage() {
  const { setLoading } = useUI();
  const [list, setList] = useState([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data } = await apiClient.get("/api/company/internships");
        console.log("📌 Company internships:", data);
        setList(data || []);
      } catch (err) {
        console.error("❌ Error loading internships:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-[#007bff] mb-6">Your Internships</h1>

      {!list.length && (
        <p className="text-center text-gray-500">No internships posted yet.</p>
      )}

      <div className="space-y-4">
        {list.map((i) => (
          <div
            key={i._id}
            className="bg-[#ffffff] dark:bg-[#007bff] p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{i.title}</h3>
              <p className="text-sm opacity-80">{i.location}</p>

              <p className="text-sm">
                <strong>Applicants:</strong> {i.applicants?.length || 0}
              </p>

              {i.applicants?.length > 0 && (
                <p className="text-sm opacity-70">
                  Latest: {i.applicants[i.applicants.length - 1]?.user?.name}
                </p>
              )}
            </div>

            <Link
              to={`/company/internships/${i._id}/applications`}
              className="px-3 py-2 bg-[#ffc107] rounded hover:opacity-90"
            >
              View Applicants
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
