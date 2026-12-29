describe('HTTP status codes (API checks with cy.request)', () => {
  [200, 301, 404, 500].forEach((code) => {
    it(`returns status ${code}`, () => {
      cy.request({
        url: `/status_codes/${code}`,
        followRedirect: false,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.equal(code);
      });
    });
  });

  it('home page loads in under 3 seconds', () => {
    cy.request('/').then((response) => {
      expect(response.status).to.equal(200);
      expect(response.duration).to.be.lessThan(3000);
    });
  });
});
