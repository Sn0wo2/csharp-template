namespace CSharpTemplate.Tests;

[TestClass]
public sealed class ProgramTests
{
    [TestMethod]
    public void Greeting()
    {
        Assert.AreEqual("Hello, world!", Program.Greeting());
    }
}
