function ResumeFormTemplate({ title, subtitle, icon:Icon }) {
  return (
    <div className="text-center py-8 text-gray-500">
      <Icon className="h-12 w-12 mx-auto mb-3 text-gray-300" />
      <p>{title}</p>
      <p className="text-sm">{subtitle}</p>
    </div>
  );
}

export default ResumeFormTemplate;
