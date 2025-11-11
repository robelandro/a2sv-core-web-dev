"use client";

export function Footer() {
  return (
    <footer className="bg-[#212121] text-muted-foreground py-8 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold text-background mb-3">FoodWagen</h3>
            <p className="text-sm">
              Your go-to platform for managing food items and restaurants.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Browse Foods
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-6 text-center text-sm">
          <p>&copy; 2025 FoodWagen. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
